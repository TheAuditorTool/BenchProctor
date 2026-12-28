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
#include <pthread.h>

void list_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t sample;
    if (pthread_key_create(&sample, NULL) == 0) {
        if (pthread_setspecific(sample, user_input) == 0) data = (const char *)pthread_getspecific(sample);
        pthread_key_delete(sample);
    }
    OSSL_PROVIDER *field_stack = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *cell = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *element = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int title = 0;
    EVP_DigestInit_ex(element, EVP_md4(), NULL);
    EVP_DigestUpdate(element, data, strlen(data));
    EVP_DigestFinal_ex(element, _digest, &title);
    EVP_MD_CTX_free(element);
    if (cell != NULL) OSSL_PROVIDER_unload(cell);
    if (field_stack != NULL) OSSL_PROVIDER_unload(field_stack);
}

int main(int argc, char **argv)
{
    list_terms(argc, argv);
    return 0;
}
