export interface Quiz {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
}

export interface Chapter {
    id: string;
    title: string;
    content: string;
    quiz: Quiz;
}

export const tutorialChapters: Chapter[] = [
    {
        id: "introduction",
        title: "1. Introduction",
        content: `
# Rancher Prime 개요 및 엔터프라이즈 기능

Rancher Prime은 엔터프라이즈급 Kubernetes 관리 플랫폼으로, 어떤 인프라(On-premise, Cloud, Edge)에서도 일관된 운영 환경을 제공합니다.

## 핵심 기능
- **멀티 클러스터 관리**: 수천 개의 클러스터를 하나의 대시보드에서 관리.
- **통합 인증 및 RBAC**: 조직의 IDP와 연동하여 세밀한 권한 제어.
- **보안 및 규정 준수**: CIS Benchmark 스캔 및 보안 정책 강제화.
- **Rancher Prime 전용 서비스**: SUSE 전문가의 24/7 지원 및 Prime 전용 레지스트리 제공.
    `,
        quiz: {
            question: "Rancher Prime이 제공하는 엔터프라이즈 전용 혜택이 아닌 것은?",
            options: [
                "24/7 전문 기술 지원",
                "Prime 전용 커스텀 레지스트리",
                "기본 오픈소스 버전만 사용 가능",
                "CIS Benchmark 기반 보안 대시보드"
            ],
            answerIndex: 2,
            explanation: "Rancher Prime은 일반 오픈소스 버전과 달리 기업 환경에 최적화된 지원과 전용 리소스를 제공합니다."
        }
    },
    {
        id: "prerequisites",
        title: "2. Prerequisites",
        content: `
# 인프라 환경 준비 가이드

성공적인 Rancher 설치를 위해 다음 하드웨어 및 소프트웨어 요구사항을 확인하세요.

## HW 권장 사양 (Small-Scale)
- **CPU**: 4 vCPUs
- **RAM**: 16 GB
- **Disk**: 100 GB (SSD 권장)

## 네트워크 포트
- **80/443**: UI/API 접속용
- **6443**: K8s API 서버
- **2379-2380**: etcd 통신용 (HA 구성 시 필수)

## OS 지원
- SLES (SUSE Linux Enterprise Server)
- RHEL, Ubuntu, CentOS (범용 배포판 지원)
    `,
        quiz: {
            question: "Rancher HA 구성을 위해 etcd 통신에 사용되는 포트 번호는?",
            options: ["80/443", "6443", "2379-2380", "10250"],
            answerIndex: 2,
            explanation: "etcd 클러스터 간의 통신과 클라이언트 요청 처리를 위해 2379 및 2380 포트가 개방되어야 합니다."
        }
    },
    {
        id: "installation",
        title: "3. Installation",
        content: `
# RKE2 기반 Rancher 설치

RKE2(Rancher Kubernetes Engine 2)는 보안이 강화된 공식 차세대 엔진입니다.

## 설치 단계 (Single Node)
1. **RKE2 설치**: \`curl -sfL https://get.rke2.io | sh -\`
2. **서비스 활성화**: \`systemctl enable --now rke2-server\`
3. **Helm 설치**: Rancher 배포를 위한 패키지 매니저 준비.
4. **Rancher 배포**: \`helm install rancher rancher-prime/rancher ...\`

## High Availability (HA) 구성
최소 3개의 노드를 사용하여 etcd 클러스터를 안정적으로 구성하고 Load Balancer를 앞에 배치합니다.
    `,
        quiz: {
            question: "Rancher 설치를 위해 사용하는 공식 패키지 매니저는?",
            options: ["Apt", "Yum", "Helm", "Pip"],
            answerIndex: 2,
            explanation: "Kubernetes 환경에서 Rancher는 일반적으로 Helm 차트를 통해 배포됩니다."
        }
    },
    {
        id: "operations",
        title: "4. Operations",
        content: `
# 클러스터 프로비저닝 및 관리

Rancher를 사용하면 클릭 몇 번으로 복잡한 클러스터를 생성할 수 있습니다.

## 사용자 관리 (RBAC)
- **Global Roles**: Rancher 시스템 전체에 대한 권한.
- **Cluster Roles**: 특정 클러스터 내의 자원 관리.
- **Project Roles**: 프로젝트(네임스페이스 그룹) 단위 권한.

## 클러스터 가져오기 (Import)
기존에 운영 중인 EKS, GKE 클러스터도 Rancher API를 통해 에이전트를 설치하여 통합 관리할 수 있습니다.
    `,
        quiz: {
            question: "Rancher에서 네임스페이스를 논리적으로 그룹화하여 관리하는 단위는?",
            options: ["Cluster", "Node", "Project", "Fleet"],
            answerIndex: 2,
            explanation: "Rancher의 'Project' 기능을 사용하면 여러 네임스페이스를 하나로 묶어 관리할 수 있습니다."
        }
    },
    {
        id: "tuning",
        title: "5. Tuning & Monitoring",
        content: `
# 성능 최적화 및 모니터링

성능이 저하되지 않도록 최적의 설정을 유지하는 것이 중요합니다.

## 튜닝 팁
- **etcd SSD 사용**: Disk I/O 지연은 클러스터 전체 성능에 영향을 줍니다.
- **리소스 제한**: 모든 파드에 적절한 CPU/Memory Request 및 Limit 설정.

## 공식 모니터링 연동
Rancher UI 내에서 'Monitoring' 앱을 설치하면 Prometheus와 Grafana가 자동으로 구성되어 대시보드가 즉시 제공됩니다.
    `,
        quiz: {
            question: "Rancher 모니터링 설치 시 자동으로 구성되는 오픈소스 도구 쌍은?",
            options: [
                "ELK - Logstash",
                "Prometheus - Grafana",
                "Zabbix - Nagios",
                "Datadog - NewRelic"
            ],
            answerIndex: 1,
            explanation: "Rancher의 모니터링 스택은 업계 표준인 Prometheus와 Grafana를 기반으로 합니다."
        }
    }
];
