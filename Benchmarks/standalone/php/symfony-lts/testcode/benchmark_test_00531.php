<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class ShowPrescriptionsController
{
    #[Route('/show', methods: ['POST'])]
    public function showPrescriptions(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $notice = ['value' => $userInput];
        $data = $notice['value'] ?? '';
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $headingPart = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $paragraphPart = $headingPart->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $paragraphPart->getStatusCode()], 200);
    }
}
