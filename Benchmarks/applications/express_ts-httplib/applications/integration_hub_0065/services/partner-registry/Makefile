CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread -I/usr/include/libxml2 -I/usr/include/postgresql
LDLIBS  = -lpq -lxml2 -pthread
SOURCES = audit_connector.cpp collect_schedule.cpp enrich_manifest.cpp fetch_receipt.cpp normalize_batch.cpp partner_register.cpp reconcile_header.cpp render_snapshot.cpp server_main.cpp
TARGET  = partner_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
