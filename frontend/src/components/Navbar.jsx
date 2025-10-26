import { Button, Container, Flex, HStack, Text, useColorMode } from '@chakra-ui/react'
import {Link} from 'react-router-dom';
import { PlusSquareIcon } from '@chakra-ui/icons'
import { IoMoon } from 'react-icons/io5'
import { LuSun } from 'react-icons/lu'



const Navbar = () => {
  const {colorMode, toggleColorMode} = useColorMode();
  return (
    <Container maxW = {"2000px"} px = {10}>
      <Flex 
        h = {16}
        alignItems={'center'}
        justifyContent={'space-between'}
        flexDir={{
          base : 'column',
          sm : 'row'
        }}
      >
        <Text
          fontSize = {{ base : "40", sm : "45"}}
          fontWeight = {"bold"}
          textTransform = {"uppercase"}
          textAlign = {"center"}
          bgGradient = {"linear(to-r, cyan.400, blue.500)"}
          bgClip = {"text"}
        >
          <Link to = {"/"}>RRTS</Link>
        </Text>

        <HStack spacing={5} alignItems={"center"}>
          <Link to = {"/create"}>
            <Button padding={5}>
              <PlusSquareIcon fontSize={30}/>
            </Button>
          </Link>

          <Button onClick={toggleColorMode} padding={5}>
            {colorMode === "light" ? <IoMoon /> : <LuSun size = "30" />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  )
}

export default Navbar
