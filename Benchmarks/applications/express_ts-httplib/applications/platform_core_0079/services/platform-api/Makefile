CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/postgresql
LDLIBS  = -lpq -pthread
SOURCES = audit_report.cpp audit_tenant.cpp build_index.cpp load_profile.cpp server_main.cpp summarize_ledger.cpp tenant_provision.cpp validate_bundle.cpp verify_batch.cpp
TARGET  = tenant_provision

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
