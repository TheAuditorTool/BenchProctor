CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = audit_header.cpp audit_partner.cpp collect_digest.cpp fetch_profile.cpp merge_summary.cpp partner_register.cpp server_main.cpp summarize_roster.cpp
TARGET  = partner_register

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
