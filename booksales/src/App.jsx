function App() {
  return (
    <>
            {/* Header */}
            <div className="container">
                <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between py-3 mb-4 border-bottom">
                    <div className="col-md-3 mb-2 mb-md-0">
                        <a href="/" className="d-inline-flex align-items-center link-body-emphasis text-decoration-none">
                          <i class="fa-solid fa-book fa-2xl" style={{ color: "rgb(116, 192, 252)" }}></i>
                          <span className="ms-2 fs-4">bookstore</span>
                        </a>
                    </div>
                    <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
                        <li>
                            <a href="#" className="nav-link px-2">Home</a>
                        </li>
                        <li>
                            <a href="#" className="nav-link px-2">Book</a>
                        </li>
                        <li>
                            <a href="#" className="nav-link px-2">Team</a>
                        </li>
                        <li>
                            <a href="#" className="nav-link px-2">Contact</a>
                        </li>
                    </ul>
                    <div className="col-md-3 text-end">
                        <button type="button" className="btn btn-outline-primary me-2">Login</button>
                        <button type="button" className="btn btn-primary">Register</button>
                    </div>
                </header>

                {/* Hero */}
                 <div className="container my-5">
                <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
                    <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
                        <h1 className="display-4 fw-bold lh-1 text-body-emphasis">Selamat Datang di Dunia Pengetahuan</h1>
                        <p className="lead">Dari buku best seller hingga rilis terbaru, temukan semua bacaan berkualitas yang kamu butuhkan untuk memperluas wawasan di Bookstore.</p>
                        <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
                            <button type="button" className="btn btn-primary btn-lg px-4 me-md-2 fw-bold">Buy Now</button>
                            <button type="button" className="btn btn-outline-secondary btn-lg px-4">Detail</button>
                        </div>
                    </div>
                    <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
                        <img className="rounded-lg-3" src="https://awsimages.detik.net.id/community/media/visual/2024/09/03/1498878143_169.jpeg?w=600&q=90" alt="" width="720"/>
                    </div>
                </div>
            </div>

            {/* Product List */}
             <section className="py-5 text-center container">
                <div className="row py-lg-5">
                    <div className="col-lg-6 col-md-8 mx-auto">
                        <h1 className="fw-light">Best Seller</h1>
                        <p className="lead text-body-secondary">Something short and leading about the collection below—its contents, the creator, etc. Make it short and sweet, but not too short so folks don’t simply skip over it entirely.</p>
                        <p>
                            <a href="#product" className="btn btn-primary my-2 m-2">View</a>
                            <a href="#" className="btn btn-secondary my-2">Other Book</a>
                        </p>
                    </div>
                </div>
            </section>
            <div className="album py-5 bg-body-tertiary" id="product">
              <div className="container">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
                  <div className="col">
                    <div className="card shadow-sm h-100">
                      <img 
                        src="https://s3-ap-southeast-1.amazonaws.com/ebook-previews/107803/323552/1.jpg" 
                        className="card-img-top" 
                        style={{ height: "225px", objectFit: "contain", backgroundColor: "#f8f9fa", padding: "10px" }} 
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold">50 to 20 - Pesan dari Paruh Perjalanan</h5>
                        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                          Apa yang didapatkan dari 50 tahun menjalani hidup? Banyak kesalahan dan kegagalan, tapi juga pelajaran dan harapan, yang membuka perspektif hidup yang berbeda dari saat seseorang masih berusia 20 tahun. Bagaimana jika seseorang yang sudah menempuh paruh perjalanan bisa mengirimkan pesan kepada dirinya sendiri yang baru mengawali langkah?Buku ini adalah buku paling personal dari Henry Manampiring, penulis mega best seller Filosofi Teras dan The Alpha Girlâs Guide. Jelang usianya yang ke-50, penulis merefl eksikan makna hidup, karier, pernikahan, menjadi orang tua, keberuntungan, dan segala pengalaman yang membentuk perjalanan hidupnya. Pesan-pesan yang juga relevan untuk pembaca, di usia dan tahap hidup mana pun, apa pun latar belakangnya
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div className="btn-group w-100">
                            <button type="button" className="btn btn-sm btn-outline-secondary w-50">View</button>
                            <button type="button" className="btn btn-sm btn-outline-primary w-50 fw-semibold">Pesan</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="card shadow-sm h-100">
                      <img 
                        src="https://ebooks.gramedia.com/ebook-covers/49184/image_highres/ID_AHPK2019MTH09AHP.jpg" 
                        className="card-img-top"  
                        style={{ height: "225px", objectFit: "contain", backgroundColor: "#f8f9fa", padding: "10px" }} 
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold">Atomic Habits</h5>
                        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                          Orang mengira ketika Anda ingin mengubah hidup, Anda perlu memikirkan hal-hal besar. Namun pakar kebiasaan terkenal kelas dunia James Clear telah menemukan sebuah cara
lain. Ia tahu bahwa perubahan nyata berasal dari efek gabungan ratusan keputusan kecil—dari mengerjakan dua push-up sehari, bangun
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div className="btn-group w-100">
                            <button type="button" className="btn btn-sm btn-outline-secondary w-50">View</button>
                            <button type="button" className="btn btn-sm btn-outline-primary w-50 fw-semibold">Pesan</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="card shadow-sm h-100">
                      <img 
                        src="https://ebooks.gramedia.com/ebook-covers/106221/image_highres/BLK_FT21761806894098.jpg" 
                        className="card-img-top" 
                        style={{ height: "225px", objectFit: "contain", backgroundColor: "#f8f9fa", padding: "10px" }} 
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold">Filosofi Teras</h5>
                        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                          Apakah kamu sering merasa khawatir akan banyak hal? Baperan? Susah move-on? Mudah tersinggung dan marah-marah di media sosial maupun dunia nyata?
                          Buku Filosofi Teras ini memberi cara latihan mental supaya kita memiliki syaraf titanium dan tidak gampang KO kesamber galau.
                          Lebih dari 2000 tahun silam
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div className="btn-group w-100">
                            <button type="button" className="btn btn-sm btn-outline-secondary w-50">View</button>
                            <button type="button" className="btn btn-sm btn-outline-primary w-50 fw-semibold">Pesan</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="card shadow-sm h-100">
                      <img 
                        src="https://ebooks.gramedia.com/ebook-covers/62925/image_highres/BLK_BIASRKYE2021802223.jpg" 
                        className="card-img-top"  
                        style={{ height: "225px", objectFit: "contain", backgroundColor: "#f8f9fa", padding: "10px" }} 
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold">Bicara Itu ada Seninya : Rahasia Komunikasi yang Efektif</h5>
                        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                          Buku ini dijabarkan agar dapat dimengerti oleh siapa saja. Anda dapat belajar dari banyak pengalaman orang-orang terkenal dan juga mengenai rahasia inti komunikasi. Jika Anda membacanya dengan runut, saya yakin rasa percaya diri Anda untuk berbicara pun akan tumbuh dengan sendirinya.
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div className="btn-group w-100">
                            <button type="button" className="btn btn-sm btn-outline-secondary w-50">View</button>
                            <button type="button" className="btn btn-sm btn-outline-primary w-50 fw-semibold">Pesan</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="card shadow-sm h-100">
                      <img 
                        src="https://ebooks.gramedia.com/ebook-covers/109764/image_highres/BLK_DMSATLDKTCYBMM1775124531716.jpg" 
                        className="card-img-top" 
                        style={{ height: "225px", objectFit: "contain", backgroundColor: "#f8f9fa", padding: "10px" }} 
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold">“Dimana Momo” “Saat Aku Tidak Lagi Diingat: Kisah tentang Cinta yang Bertahan Melebihi Memori”</h5>
                        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                          Buku puisi berjudul “Dimana Momo” “Saat Aku Tidak Lagi Diingat: Kisah tentang Cinta yang Bertahan Melebihi Memori” merupakan karya Mariana Foo. Sebuah antologi puisi yang merobek hati tentang Merry, seorang wanita yang kehilangan dirinya sedikit demi sedikit karena demensia. Saksikan bagaimana cinta
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div className="btn-group w-100">
                            <button type="button" className="btn btn-sm btn-outline-secondary w-50">View</button>
                            <button type="button" className="btn btn-sm btn-outline-primary w-50 fw-semibold">Pesan</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col">
                    <div className="card shadow-sm h-100">
                      <img 
                        src="https://ebooks.gramedia.com/ebook-covers/73740/image_highres/BLK_MHTDRR202296784.jpg" 
                        className="card-img-top" 
                        style={{ height: "225px", objectFit: "contain", backgroundColor: "#f8f9fa", padding: "10px" }} 
                      />
                      <div className="card-body d-flex flex-column">
                        <h5 className="card-title fw-bold">MetroPop: Harga Teman: Design, Resign, Redesign</h5>
                        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
                          Hanya gara-gara kesalahan kecil, Uji dipecat dari kantornya yang mentereng bahkan sebelum masa percobaannya selesai. Kini Uji tidak punya sumber
                          pendapatan selain jasa desain lepas di Twitter. Masalahnya, permintaan klien kerap kali ajaib, mulai dari minta selesai satu malam sampai minta harga
                          teman, padahal nggak kenal
                        </p>
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <div className="btn-group w-100">
                            <button type="button" className="btn btn-sm btn-outline-secondary w-50">View</button>
                            <button type="button" className="btn btn-sm btn-outline-primary w-50 fw-semibold">Pesan</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Section */}
            <section className="py-5 text-center container">
              <div className="row py-lg-5">
                <div className="col-lg-8 col-md-10 mx-auto">
                  <h2 className="fw-light mb-4">Tim Kami</h2>
                  <p className="lead text-body-secondary mb-5">Orang-orang hebat di balik berjalannya project ini.</p>
                  
                  <div className="row text-center">
                    <div className="col-lg-4 mb-4">
                       <img 
                        src="https://awsimages.detik.net.id/visual/2021/11/12/ilustrasi-manusia-jenius-dok-freepik_169.jpeg?w=1200"  
                        className="rounded-circle mb-3" 
                        width="140" 
                        height="140" 
                        style={{ objectFit: "cover" }} 
                      />
                      <h3 className="fw-normal">Ahmad Fachri</h3>
                      <p className="text-muted">Backend Developer</p>
                    </div>
                    
                    <div className="col-lg-4 mb-4">
                      <img 
                        src="https://www.yesdok.com/visual/slideshow/article_f99a4a3cff19f81a0687def7032d8b39b6d0a68a.jpg?w=1200"  
                        className="rounded-circle mb-3" 
                        width="140" 
                        height="140" 
                        style={{ objectFit: "cover" }} 
                      />
                      <h3 className="fw-normal">Agung</h3>
                      <p className="text-muted">Frontend Developer</p>
                    </div>

                    <div className="col-lg-4 mb-4">
                       <img 
                        src="https://awsimages.detik.net.id/community/media/visual/2018/03/03/39f24229-6f26-4a17-aa92-44c3bd3dae9e_43.jpeg?w=600&q=90"  
                        className="rounded-circle mb-3" 
                        width="140" 
                        height="140" 
                        style={{ objectFit: "cover" }} 
                      />
                      <h3 className="fw-normal">Asep</h3>
                      <p className="text-muted">UI/UX</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* Contact Section */}
            <section className="py-5 bg-body-tertiary">
              <div className="container">
                <div className="row text-center mb-4">
                  <div className="col-lg-8 mx-auto">
                    <h2 className="fw-light">Hubungi Kami</h2>
                    <p className="lead text-body-secondary">
                      Punya pertanyaan, kritik, atau masukan untuk pengembangan sistem ini? Jangan ragu untuk mengirimkan pesan kepada kami.
                    </p>
                  </div>
                </div>
                
                <div className="row justify-content-center">
                  <div className="col-md-8 col-lg-6">
                    <div className="card shadow-sm border-0">
                      <div className="card-body p-4 p-md-5">
                        <form>
                          <div className="row g-3">
                            <div className="col-sm-6">
                              <label htmlFor="firstName" className="form-label">Nama Depan</label>
                              <input type="text" className="form-control" required />
                            </div>
                            
                            <div className="col-sm-6">
                              <label htmlFor="lastName" className="form-label">Nama Belakang</label>
                              <input type="text" className="form-control"/>
                            </div>

                            <div className="col-12">
                              <label htmlFor="email" className="form-label">Alamat Email</label>
                              <input type="email" className="form-control" required />
                            </div>

                            <div className="col-12">
                              <label htmlFor="message" className="form-label">Pesan</label>
                              <textarea className="form-control" id="message" rows="5" required></textarea>
                            </div>

                            <div className="col-12 text-center mt-4">
                              <button type="submit" className="btn btn-primary w-100 py-2">Kirim Pesan</button>
                            </div>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            {/* Footer */}
            <footer className="py-3 my-4">
                <ul className="nav justify-content-center border-bottom pb-3 mb-3">
                    <li className="nav-item">
                        <a href="#" className="nav-link px-2 text-body-secondary">Home</a>
                    </li>
                    <li className="nav-item">
                        <a href="#" className="nav-link px-2 text-body-secondary">Features</a>
                    </li>
                    <li className="nav-item">
                        <a href="#" className="nav-link px-2 text-body-secondary">Pricing</a>
                    </li>
                    <li className="nav-item">
                        <a href="#" className="nav-link px-2 text-body-secondary">FAQs</a>
                    </li>
                    <li className="nav-item">
                        <a href="#" className="nav-link px-2 text-body-secondary">About</a>
                    </li>
                </ul>
                <p className="text-center text-body-secondary">&copy;2026 NF Academy</p>
            </footer>
          </div>
    </>
  )
}

export default App
