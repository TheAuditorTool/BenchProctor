<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockCustomersController
{
    public function unlockCustomers(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = sprintf('%s', $userInput);
        $subject = ltrim((string) $data, '/');
        $portionStrip = file_get_contents('/var/app/data/' . (string)$subject);
        return new JsonResponse(['content' => $portionStrip], 200);
    }
}
