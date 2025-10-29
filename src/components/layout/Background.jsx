import { motion } from 'framer-motion';
import { memo, useContext } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';

const Background = memo(({ weathercode }) => {
  const { getWeatherConditionFromCode } = useContext(ThemeContext);
  const condition = getWeatherConditionFromCode(weathercode);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 -z-10 bg-gradient-to-br from-theme-background-from to-theme-background-to"
    />
  );
});

Background.displayName = 'Background';

export default Background;
