<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/trainings/rank', methods: ['POST'])]
class RankTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = explode(',', (string) $userInput);
        $remarkPage = [];
        while (count($strip)) { $remarkPage[] = trim(array_shift($strip)); }
        $data = implode(',', $remarkPage);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $extent = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $extent->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
