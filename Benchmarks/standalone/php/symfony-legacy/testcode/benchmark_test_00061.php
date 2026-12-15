<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ScheduleCampaignsController
{
    public function scheduleCampaigns(Request $request)
    {
        $userInput = $request->getContent();
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $checkedPath = '/var/app/data/' . basename($data);
        $archived = copy((string)$checkedPath, '/var/app/archive/' . basename((string)$checkedPath));
        return new JsonResponse(['archived' => $archived], 200);
    }
}
