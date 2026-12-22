// Sections components
import BaseLayout from "layouts/sections/components/BaseLayout";

// @mui material components
import { Link } from "react-router-dom";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Icon from "@mui/material/Icon";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import firstImage from "assets/images/huangdi-neijing.jpg";
import bookCover1Img from "assets/images/external/book-cover-1.jpg";
import bookCover2Img from "assets/images/external/book-cover-2.jpg";
import bookCover3Img from "assets/images/external/book-cover-3.jpg";
import bookCover4Img from "assets/images/external/book-cover-4.jpg";
import chineseMedicineHerbsImg from "assets/images/external/chinese-medicine-herbs.jpg";
import herbsInBasketImg from "assets/images/external/herbs-in-basket.jpg";
import researchCollectionHeroImg from "assets/images/external/research-collection-hero.png";

function Navbars() {
  const secondImage = chineseMedicineHerbsImg;
  const thirdImage = herbsInBasketImg;
  const forthImage = researchCollectionHeroImg;

  return (
    <BaseLayout breadcrumb={[{ label: "Medical Books" }]}>
      <MKBox component="section">
        <Grid container>
          <Grid item>
            <MKTypography variant="h3" mt={6} mb={3}>
              Traditional Chinese Medicine Medical Books
            </MKTypography>
          </Grid>

          <Grid item>
            <MKBox
              component="img"
              src={bookCover1Img}
              alt="The Yellow Emperor's Inner Classic"
              borderRadius="lg"
              width="25%"
              mb={3}
              sx={{ objectFit: "cover", maxHeight: "450px" }}
            />
            <MKBox
              component="img"
              src={bookCover2Img}
              alt="The Classic of Nan-Ching"
              borderRadius="lg"
              width="25%"
              mb={3}
              sx={{ objectFit: "cover", maxHeight: "450px" }}
            />
            <MKBox
              component="img"
              src={bookCover3Img}
              alt="Treatise on feberile disease caused by Cold"
              borderRadius="lg"
              width="25%"
              mb={3}
              sx={{ objectFit: "cover", maxHeight: "450px" }}
            />
            <MKBox
              component="img"
              src={bookCover4Img}
              alt="Shennong's Materia Medica"
              borderRadius="lg"
              width="25%"
              mb={3}
              sx={{ objectFit: "cover", maxHeight: "450px" }}
            />
          </Grid>

          <Grid item>
            <MKTypography variant="body2" color="text" sx={{ textAlign: "justify" }} mb={3}>
              Traditional Chinese Medicine (TCM) is a complete medical system that has developed
              over thousands of years. It takes a holistic approach to health, focusing on balance
              between the body, mind, and environment. Instead of just treating symptoms, TCM looks
              for the root cause of illness, often using tools like herbs, acupuncture, diet,
              exercise, and lifestyle changes.
            </MKTypography>

            <MKTypography variant="body2" color="text" sx={{ textAlign: "justify" }} mb={3}>
              The knowledge and methods of TCM have been carefully recorded and passed down through
              ancient medical texts. These books are not just practical guides for treating
              disease—they also reflect Chinese philosophy, culture, and views on life. Many of them
              are written in a question-and-answer style, using symbolic language like yin and yang,
              the five elements, and qi to explain how the body works.
            </MKTypography>

            <MKTypography variant="body2" color="text" sx={{ textAlign: "justify" }} mb={3}>
              Among these, several classic texts stand out as the most important and influential in
              shaping Chinese medicine. These books laid the foundation for diagnosis, treatment,
              and understanding of health in TCM.
            </MKTypography>
          </Grid>
        </Grid>

        <MKBox mb={3} textAlign="center" mt={6}>
          <MKTypography variant="h3">Related Blogs</MKTypography>
        </MKBox>

        <Container>
          <Grid container spacing={3}>
            <Grid item md={12} lg={6}>
              <MKBox
                display="flex"
                alignItems="center"
                borderRadius="xl"
                py={6}
                sx={{
                  backgroundImage: ({
                    functions: { linearGradient, rgba },
                    palette: { gradients },
                  }) =>
                    `${linearGradient(
                      rgba(gradients.dark.main, 0.8),
                      rgba(gradients.dark.state, 0.8)
                    )}, url(${firstImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Container>
                  <MKTypography variant="h4" color="white" mb={1}>
                    黃帝內經
                  </MKTypography>
                  <MKTypography variant="h2" color="white" mb={1}>
                    The Yellow Emperor's Inner Classic
                  </MKTypography>
                  <MKTypography variant="body1" color="white" opacity={0.8} mb={2}>
                    An ancient medical text structured as a dialogue between the Yellow Emperor and
                    his ministers. It lays the theoretical foundation of TCM, covering topics such
                    as Yin-Yang, Five Elements, Qi, meridians, and diagnostic methods. It is
                    considered the cornerstone of Chinese medical philosophy.
                  </MKTypography>
                  <MKTypography
                    component={Link}
                    to="/sections/medical-books/the-yellow-emperors-inner-classic"
                    variant="body2"
                    color="white"
                    fontWeight="regular"
                    sx={{
                      display: "flex",
                      alignItems: "center",

                      "& .material-icons-round": {
                        fontSize: "1.125rem",
                        transform: `translateX(3px)`,
                        transition: "transform 0.2s cubic-bezier(0.34, 1.61, 0.7, 1.3)",
                      },

                      "&:hover .material-icons-round, &:focus .material-icons-round": {
                        transform: `translateX(6px)`,
                      },
                    }}
                  >
                    Read more <Icon sx={{ fontWeight: "bold" }}>arrow_forward</Icon>
                  </MKTypography>
                </Container>
              </MKBox>
            </Grid>

            <Grid item md={12} lg={6}>
              <MKBox
                display="flex"
                alignItems="center"
                borderRadius="xl"
                py={6}
                sx={{
                  backgroundImage: ({
                    functions: { linearGradient, rgba },
                    palette: { gradients },
                  }) =>
                    `${linearGradient(
                      rgba(gradients.dark.main, 0.8),
                      rgba(gradients.dark.state, 0.8)
                    )}, url(${secondImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Container>
                  <MKTypography variant="h4" color="white" mb={1}>
                    難經
                  </MKTypography>
                  <MKTypography variant="h2" color="white" mb={1}>
                    The Classic of Nan-Ching
                  </MKTypography>
                  <MKTypography variant="body1" color="white" opacity={0.8} mb={2}>
                    A follow-up to the Neijing, written in a Q&A format to address 81 complex
                    problems in TCM, especially regarding pulse diagnosis, organ theory, and
                    meridians. It deepens and clarifies earlier theories, and has had strong
                    influence, especially in Japanese acupuncture.
                  </MKTypography>
                  <MKTypography
                    component={Link}
                    to="/sections/medical-books/the-classic-of-nan-ching"
                    variant="body2"
                    color="white"
                    fontWeight="regular"
                    sx={{
                      display: "flex",
                      alignItems: "center",

                      "& .material-icons-round": {
                        fontSize: "1.125rem",
                        transform: `translateX(3px)`,
                        transition: "transform 0.2s cubic-bezier(0.34, 1.61, 0.7, 1.3)",
                      },

                      "&:hover .material-icons-round, &:focus .material-icons-round": {
                        transform: `translateX(6px)`,
                      },
                    }}
                  >
                    Read more <Icon sx={{ fontWeight: "bold" }}>arrow_forward</Icon>
                  </MKTypography>
                </Container>
              </MKBox>
            </Grid>

            <Grid item md={12} lg={6}>
              <MKBox
                display="flex"
                alignItems="center"
                borderRadius="xl"
                py={6}
                sx={{
                  backgroundImage: ({
                    functions: { linearGradient, rgba },
                    palette: { gradients },
                  }) =>
                    `${linearGradient(
                      rgba(gradients.dark.main, 0.8),
                      rgba(gradients.dark.state, 0.8)
                    )}, url(${thirdImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Container>
                  <MKTypography variant="h4" color="white" mb={1}>
                    傷寒論
                  </MKTypography>
                  <MKTypography variant="h2" color="white" mb={1}>
                    Treatise on feberile disease caused by Cold
                  </MKTypography>
                  <MKTypography variant="body1" color="white" opacity={0.8} mb={2}>
                    A clinical guide by Zhang Zhongjing on diagnosing and treating external
                    infectious diseases (called "cold damage") using herbal formulas. Organized into
                    the Six Stages of disease progression, it is one of the earliest practical TCM
                    manuals.
                  </MKTypography>
                  <MKTypography
                    component={Link}
                    to="/sections/medical-books/treatise-on-feberile-disease-caused-by-cold"
                    variant="body2"
                    color="white"
                    fontWeight="regular"
                    sx={{
                      display: "flex",
                      alignItems: "center",

                      "& .material-icons-round": {
                        fontSize: "1.125rem",
                        transform: `translateX(3px)`,
                        transition: "transform 0.2s cubic-bezier(0.34, 1.61, 0.7, 1.3)",
                      },

                      "&:hover .material-icons-round, &:focus .material-icons-round": {
                        transform: `translateX(6px)`,
                      },
                    }}
                  >
                    Read more <Icon sx={{ fontWeight: "bold" }}>arrow_forward</Icon>
                  </MKTypography>
                </Container>
              </MKBox>
            </Grid>

            <Grid item md={12} lg={6}>
              <MKBox
                display="flex"
                alignItems="center"
                borderRadius="xl"
                py={6}
                sx={{
                  backgroundImage: ({
                    functions: { linearGradient, rgba },
                    palette: { gradients },
                  }) =>
                    `${linearGradient(
                      rgba(gradients.dark.main, 0.8),
                      rgba(gradients.dark.state, 0.8)
                    )}, url(${forthImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <Container>
                  <MKTypography variant="h4" color="white" mb={1}>
                    神農本草經
                  </MKTypography>
                  <MKTypography variant="h2" color="white" mb={1}>
                    Shennong's Materia Medica
                  </MKTypography>
                  <MKTypography variant="body1" color="white" opacity={0.8} mb={2}>
                    The oldest Chinese pharmacopoeia, attributed to the legendary Shen Nong. It
                    categorizes 365 herbs and substances into three grades based on safety and
                    effectiveness, forming the foundation for Chinese herbal medicine.
                  </MKTypography>
                  <MKTypography
                    component={Link}
                    to="/sections/medical-books/shennongs-materia-medica"
                    variant="body2"
                    color="white"
                    fontWeight="regular"
                    sx={{
                      display: "flex",
                      alignItems: "center",

                      "& .material-icons-round": {
                        fontSize: "1.125rem",
                        transform: `translateX(3px)`,
                        transition: "transform 0.2s cubic-bezier(0.34, 1.61, 0.7, 1.3)",
                      },

                      "&:hover .material-icons-round, &:focus .material-icons-round": {
                        transform: `translateX(6px)`,
                      },
                    }}
                  >
                    Read more <Icon sx={{ fontWeight: "bold" }}>arrow_forward</Icon>
                  </MKTypography>
                </Container>
              </MKBox>
            </Grid>
          </Grid>
        </Container>
      </MKBox>
    </BaseLayout>
  );
}

export default Navbars;
