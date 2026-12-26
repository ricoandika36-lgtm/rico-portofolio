use laravel::inertia::{self, Page, props};

pub async fn show() -> Page {
    inertia::render("Portofolio", props! { laravelVersion => laravel::VERSION })
}
