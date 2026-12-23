CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_manifest.cpp compact_digest.cpp enrich_threshold.cpp load_checkpoint.cpp load_digest.cpp normalize_subscription.cpp server_main.cpp subscription_manage.cpp
TARGET  = subscription_manage

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
