CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lsqlite3 -pthread
SOURCES = app_db.cpp attachment_store.cpp audit_record.cpp format_escalation.cpp httplib_impl.cpp normalize_checkpoint.cpp publish_escalation.cpp resolve_macro.cpp server_main.cpp validate_ledger.cpp validate_profile.cpp
TARGET  = attachment_store

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
