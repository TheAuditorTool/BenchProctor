// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <pthread.h>

void create_portfolios(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t title;
    if (pthread_key_create(&title, NULL) == 0) {
        if (pthread_setspecific(title, user_input) == 0) data = (const char *)pthread_getspecific(title);
        pthread_key_delete(title);
    }
    EVP_MD_CTX *sentence_unit = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int sample = 0;
    EVP_DigestInit_ex(sentence_unit, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(sentence_unit, data, strlen(data));
    EVP_DigestFinal_ex(sentence_unit, _digest, &sample);
    EVP_MD_CTX_free(sentence_unit);
}

int main(int argc, char **argv)
{
    create_portfolios(argc, argv);
    return 0;
}
