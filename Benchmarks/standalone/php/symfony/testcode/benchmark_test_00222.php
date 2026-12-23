<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'leases_', path: '/leases')]
class PrioritizeLeasesController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeLeases(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = json_decode($userInput, true)['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        $heading = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $heading));
        $portionRow = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9_.%]+$#D')]);
        if (count($portionRow) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $extent = popen('whois -- ' . (string)$data, 'r');
        $section = stream_get_contents($extent);
        pclose($extent);
        return new JsonResponse(['record' => $section], 200);
    }
}
