CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = app_db.cpp build_snapshot.cpp compact_checkpoint.cpp httplib_impl.cpp load_manifest.cpp normalize_policy.cpp partner_register.cpp server_main.cpp summarize_checkpoint.cpp summarize_webhook.cpp
TARGET  = partner_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
