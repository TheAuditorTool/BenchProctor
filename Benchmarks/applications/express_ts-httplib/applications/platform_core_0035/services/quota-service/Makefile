CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lcurl -pthread
SOURCES = audit_batch.cpp build_schedule.cpp enrich_tenant.cpp export_secret.cpp quota_enforce.cpp reconcile_quota.cpp render_ledger.cpp rotate_header.cpp server_main.cpp
TARGET  = quota_enforce

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
