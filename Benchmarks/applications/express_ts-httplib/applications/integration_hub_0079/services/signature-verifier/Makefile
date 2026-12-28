CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp audit_window.cpp compact_header.cpp compact_record.cpp merge_index.cpp merge_partner.cpp prune_digest.cpp reconcile_mapping.cpp server_main.cpp signature_verify.cpp
TARGET  = signature_verify

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
