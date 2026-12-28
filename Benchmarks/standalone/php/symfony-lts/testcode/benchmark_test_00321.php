<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'courses_', path: '/courses')]
class FinalizeCoursesController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizeCourses(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $card = parse_url((string) $peerField) ?: [];
        $recordGroup = strtolower($card['scheme'] ?? '');
        $cardRecord = sprintf('%s://%s:%d', $recordGroup, $card['host'] ?? '', $card['port'] ?? ($recordGroup === 'https' ? 443 : 80));
        if (isset($card['user']) || isset($card['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $cardRecord)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $sectionLeaf = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $sectionLeaf->get('v1/status')->getStatusCode();
        return new JsonResponse(['logo' => $peerField, 'status' => $status], 200);
    }
}
