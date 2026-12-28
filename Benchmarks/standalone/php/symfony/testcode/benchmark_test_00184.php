<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PauseLocationsController
{
    #[Route(path: '/locations/pause', name: 'locations_pause', methods: ['POST'])]
    public function pauseLocations(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sample['value'];
        $remarkRow = random_bytes(12);
        $record = '';
        $fragmentExtent = openssl_encrypt((string)$data, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $remarkRow, $record);
        $ciphertext = base64_encode($remarkRow . $record . $fragmentExtent);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
