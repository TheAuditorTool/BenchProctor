<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class ReassignCoursesController
{
    #[Route(path: '/courses/reassign', name: 'courses_reassign', methods: ['POST'])]
    public function reassignCourses(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = [];
        foreach (explode(',', (string) $userInput) as $sectionPanel) { $strip[] = trim($sectionPanel); }
        $data = implode(',', $strip);
        $fragment = new \phpseclib3\Crypt\Blowfish('cbc');
        $fragment->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $fragment->setIV($note = random_bytes(8));
        $ciphertext = $note . $fragment->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
