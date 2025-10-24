import { Card, CardContent, Grid2, Typography } from "@mui/material";
import { cardData } from "../../utils/Data";

const HomePageCards = () => {
  return (
    <Grid2 container spacing={6} className="mb-16">
      {cardData.map((card, index) => (
        <Grid2 item size={{ xs: 12, md: 4 }} key={index}>
          <Card className={`${card.cardStyles.firstLayer}`}>
            <CardContent className="text-center p-8 relative overflow-hidden">
              {}
              <div className={`${card.cardStyles.secondLayer}`}></div>
              <div className="relative z-10">
                <div className={`${card.cardStyles.thirdLayer}`}>
                  {card.icon}
                </div>

                <Typography
                  variant="h5"
                  component="h2"
                  gutterBottom
                  className="font-bold text-white"
                >
                  {card.cardTitle}
                </Typography>
                <Typography
                  variant="body1"
                  className="text-gray-300 leading-relaxed"
                >
                  {card.catdText}
                </Typography>
              </div>
            </CardContent>
          </Card>
        </Grid2>
      ))}
    </Grid2>
  );
};

export default HomePageCards;
