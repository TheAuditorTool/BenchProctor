<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DetailRostersController
{
    #[Route(path: '/rosters/detail', name: 'rosters_detail', methods: ['POST'])]
    public function detailRosters(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        ['value' => $data] = ['value' => $userInput];
        $memoStack = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$memoStack . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
