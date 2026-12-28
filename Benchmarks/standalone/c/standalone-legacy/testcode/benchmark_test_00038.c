// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/provider.h>
#include <ctype.h>

void update_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t sample = 0, text_sheet = 0;
    for (const char *panel = user_input; ; ) {
        const char *element = strchr(panel, ',');
        size_t cell = element != NULL ? (size_t)(element - panel) : strlen(panel);
        while (cell > 0 && isspace((unsigned char)*panel)) { ++panel; --cell; }
        while (cell > 0 && isspace((unsigned char)panel[cell - 1])) --cell;
        if (text_sheet++ > 0 && sample < sizeof(data) - 1) data[sample++] = ',';
        if (cell > sizeof(data) - 1 - sample) cell = sizeof(data) - 1 - sample;
        memcpy(data + sample, panel, cell);
        sample += cell;
        data[sample] = '\0';
        if (element == NULL) break;
        panel = element + 1;
    }
    OSSL_PROVIDER *title_tile = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *sentence = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *title = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int heading = 0;
    EVP_DigestInit_ex(title, EVP_md4(), NULL);
    EVP_DigestUpdate(title, data, strlen(data));
    EVP_DigestFinal_ex(title, _digest, &heading);
    EVP_MD_CTX_free(title);
    if (sentence != NULL) OSSL_PROVIDER_unload(sentence);
    if (title_tile != NULL) OSSL_PROVIDER_unload(title_tile);
}

int main(int argc, char **argv)
{
    update_coupons(argc, argv);
    return 0;
}
