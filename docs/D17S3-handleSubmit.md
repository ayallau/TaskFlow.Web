# React Hook Form - handleSubmit

```jsx
<form onSubmit={handleSubmit(onValid)}></form>
```

- **המימוש הנכון והמקובל יותר.**
- `handleSubmit(onValid)` מבוצעת בזמן render ומחזירה פונקציית `onSubmit`.
- בעת שליחת הטופס React Hook Form מבצע validation ומפעיל את `onValid(values)` רק אם הטופס תקין.
- ל-`onValid` מועברים ערכי הטופס המאומתים.

```jsx
<form onSubmit={() => handleSubmit(onValid)}></form>
```

- `handleSubmit(onValid)` מבוצעת רק בעת שליחת הטופס, ולא בזמן render.
- הפונקציה שהיא מחזירה לא נקראת ולא מועברת ל-React, לכן validation ו-`onValid` לא יפעלו כמצופה.
- אם בכל זאת רוצים arrow function, יש להעביר ולהפעיל את הפונקציה כך:

```jsx
<form onSubmit={(event) => handleSubmit(onValid)(event)}></form>
```

לרוב עדיף להשתמש ישירות בגרסה הראשונה.

```jsx
<form onSubmit={onValid}></form>
```

- מגדיר את `onValid` ישירות כ-handler של אירוע submit.
- React מעביר ל-`onValid` את אירוע DOM (`SubmitEvent`), ולא את ערכי הטופס המאומתים.
- אין validation אוטומטי של React Hook Form, ולכן המימוש הזה אינו תחליף ל-`handleSubmit(onValid)`.
