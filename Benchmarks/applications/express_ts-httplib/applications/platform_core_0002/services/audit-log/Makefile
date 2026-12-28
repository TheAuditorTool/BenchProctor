CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_profile.cpp annotate_quota.cpp app_db.cpp audit_append.cpp reconcile_secret.cpp server_main.cpp summarize_snapshot.cpp validate_digest.cpp verify_receipt.cpp
TARGET  = audit_append

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
