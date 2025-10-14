package com.proberen.www.test.dao;

import com.proberen.www.Starter;
import com.proberen.www.dao.CnUserDaoMapper;
import com.proberen.www.entity.CnUser;
import com.proberen.www.service.impl.CnUserServiceImpl;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;

import javax.annotation.Resource;

//告诉springboot项目使用那种样式的单元测式
@RunWith(SpringJUnit4ClassRunner.class)
//告诉spring那个为启动类
@SpringBootTest(classes= Starter.class)
public class CnUSerTest {
    @Resource(name="cnUserDao")
    private CnUserDaoMapper cnUserDaoMapper;
    @Test
    public void test1(){
        CnUser cnUser=cnUserDaoMapper.findByName("rlk");
        System.out.println(cnUser);
    }
}
