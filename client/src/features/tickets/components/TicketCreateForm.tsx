import { useNavigate } from 'react-router-dom';
import styles from './TicketForm.module.css';
import { useEffect, useState } from 'react';
import type { User } from '../types/ticket.types';
import { useUsers } from '../../users/hooks/useUser';


export function TicketCreateForm() {
  const navigate = useNavigate();

  // 🔴 TODO:
  // 1. set up controlled component state for: title, description, priority, category,
  //    reporterName, reporterEmail, assigneeId
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [category, setCategory] = useState("bug");
  const [reporterName, setReporterName] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  // 2. fetch users from GET /api/users on mount (for the assignee dropdown)
  const {users, loading:usersLoading} = useUsers();
  const [errors, setErrors] = useState<Record<string,string>>({});
  const [submitting, setSubmitting] = useState(false);

  // 3. implement client-side validation:
  //    - title: min 5 characters
  //    - description, reporterName: required
  //    - reporterEmail: required + valid email format
  //    display inline error messages under each field when invalid
  function validate(){
    const newErrors: Record<string,string>={};

    if(title.trim().length < 5){
      newErrors.title = "Title must be at least 5 characters";
    }
    if(!description){
      newErrors.description = "description is required";
    }
    if(!reporterName){
      newErrors.reporterName = "reporterName is required";
    }
    if(!reporterEmail){
      newErrors.reporterEmail = "Reporter email is required";
    }else if (!/\S+@\S+.\S+/.test(reporterEmail)){
      newErrors.reporterEmail = "Reporter email is invalid"
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length===0;
  }
  // 4. on submit, POST to /api/tickets with the form data,
  //    then navigate to /tickets/:id using the returned ticket id
  // 5. track a "submitting" state — disable the submit button and show "Saving..." while the request is in flight

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try{
      const res = await fetch(`http://localhost:4000/api/tickets`,{
        method: "POST",
        headers:{
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description,
          priority,
          category,
          reporterName,
          reporterEmail,
          assigneeId: assigneeId ? Number(assigneeId): null,
        }),
      });
      if (!res.ok){
        throw new Error("Failed to create ticket");
      }
      const result = await res.json();
      navigate(`/tickets/${result.data.id}`);
    }catch{
      setErrors({
        form: "Failed to create ticket"
      })
    }finally{
      setSubmitting(false);
    }
  }
  return (
    <div className={styles.container}>
      <h1>Create Ticket</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        {errors.form && <div className={styles.error}>{errors.form}</div>}
        <div className={styles.field}>
          <label htmlFor="title">Title *</label>
          <input id="title" type="text" value={title} onChange={(e)=>setTitle(e.target.value)}/>
          {/* render error message here */}
          {errors.title && <div className={styles.error}>{errors.title}</div>}
        </div>

        <div className={styles.field}>
          <label htmlFor="description">Description *</label>
          <textarea id="description" rows={6} value={description} onChange={(e)=>setDescription(e.target.value)}/>
          {/* render error message here */}
          {errors.description && <div className={styles.error}>{errors.description}</div>}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="priority">Priority *</label>
            <select id="priority" value={priority} onChange={(e)=> setPriority(e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="category">Category *</label>
            <select id="category" value={category} onChange={(e)=> setCategory(e.target.value)}>
              <option value="bug">Bug</option>
              <option value="feature_request">Feature Request</option>
              <option value="question">Question</option>
              <option value="account_issue">Account Issue</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="reporterName">Reporter Name *</label>
            <input id="reporterName" type="text" value={reporterName} onChange={(e)=>setReporterName(e.target.value)}/>
            {/* render error message here */}
            {errors.reporterName && <div className={styles.error}>{errors.reporterName}</div>}
          </div>

          <div className={styles.field}>
            <label htmlFor="reporterEmail">Reporter Email *</label>
            <input id="reporterEmail" type="email" value={reporterEmail} onChange={(e)=>setReporterEmail(e.target.value)}/>
            {/* render error message here */}
            {errors.reporterEmail && <div className={styles.error}>{errors.reporterEmail}</div>}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="assigneeId">Assignee</label>
          <select id="assigneeId" value={assigneeId} onChange={(e)=>setAssigneeId(e.target.value)}>
            <option value="">{usersLoading ? "Loading users...":"Unassigned"}</option>
            {/* render one <option> per user from the fetched users list */}
            {users.map((user)=>(
              <option key={user.id} value={user.id}>{user.displayName}</option>
            ))}
          </select>
        </div>

        <div className={styles.actions}>
          <button type="submit" className={styles.submitButton} disabled={submitting}>
            {submitting ? "Saving" : "Create Ticket"}
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className={styles.cancelButton}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
