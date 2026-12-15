<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListBatchesController
{
    public function listBatches(Request $request)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
