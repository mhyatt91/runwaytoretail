import "./Profile.css";

export default function Profile({
  onUploadItem,
  onCardClick,
  onAddClick,
  onProfileChange,
  onLogout,
}) {
  return (
    <section className="profile">
      <SideBar onProfileChange={onProfileChange} onLogout={onLogout} />
      <ClothesSection
        onCardClick={onCardClick}
        onAddClick={onAddClick}
        onUploadItem={onUploadItem}
      />
    </section>
  );
}
