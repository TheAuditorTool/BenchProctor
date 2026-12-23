<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReassignPickupsController
{
    #[Route(path: '/pickups/reassign/{id<.+>}', name: 'pickups_reassign', methods: ['POST'])]
    public function reassignPickups(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $field = explode(',', $userInput);
        $data = implode(' ', $field);
        $subjectBatch = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$subjectBatch . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
