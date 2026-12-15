<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/addresses/reschedule', methods: ['POST'])]
class RescheduleAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
