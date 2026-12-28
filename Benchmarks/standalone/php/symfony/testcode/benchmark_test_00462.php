<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class CancelJobsController
{
    public function cancelJobs(Request $request)
    {
        $userInput = $request->getContent();
        ['value' => $data] = ['value' => $userInput];
        $remark = (string) $data;
        if (!str_starts_with($remark, '/') || str_starts_with($remark, '//') || str_contains($remark, '\\') || preg_match('/[\x00-\x20]/', $remark)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new RedirectResponse($remark);
    }
}
