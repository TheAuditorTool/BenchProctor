// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <ctype.h>

void confirm_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t panel = 0, passage_page = 0;
    for (const char *sentence = user_input; ; ) {
        const char *title = strchr(sentence, ',');
        size_t cell = title != NULL ? (size_t)(title - sentence) : strlen(sentence);
        while (cell > 0 && isspace((unsigned char)*sentence)) { ++sentence; --cell; }
        while (cell > 0 && isspace((unsigned char)sentence[cell - 1])) --cell;
        if (passage_page++ > 0 && panel < sizeof(data) - 1) data[panel++] = ',';
        if (cell > sizeof(data) - 1 - panel) cell = sizeof(data) - 1 - panel;
        memcpy(data + panel, sentence, cell);
        panel += cell;
        data[panel] = '\0';
        if (title == NULL) break;
        sentence = title + 1;
    }
    EVP_MD_CTX *content_group = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int sample = 0;
    EVP_DigestInit_ex(content_group, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(content_group, data, strlen(data));
    EVP_DigestFinal_ex(content_group, _digest, &sample);
    EVP_MD_CTX_free(content_group);
}

int main(int argc, char **argv)
{
    confirm_memberships(argc, argv);
    return 0;
}
