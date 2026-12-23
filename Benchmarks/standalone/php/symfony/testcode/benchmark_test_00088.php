<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'budgets_', path: '/budgets')]
class PlanBudgetsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planBudgets(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = vsprintf('%1$s', [$userInput]);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $sentence = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $sentence->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
