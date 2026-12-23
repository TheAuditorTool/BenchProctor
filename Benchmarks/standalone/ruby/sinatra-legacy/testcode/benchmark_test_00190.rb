# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "net/ldap"

class PrioritizeBadges < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |note| note.provided? && note.basic? ? note.username : "" }.to_s
    clause_column = lambda do |cell|
      cell.to_s.strip
    end
    data = clause_column.call(user_input)
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    _ldap_url = URI(ENV.fetch("LDAP_URL", "ldap://directory:1389"))
    bind_dn = ENV.fetch("LDAP_BIND_DN", "")
    bind_password = File.file?("/run/secrets/ldap_bind_password") ? File.read("/run/secrets/ldap_bind_password") : ""
    if bind_dn.empty? || bind_password.empty?
      halt 503, JSON.generate({ error: "directory unavailable" })
      return
    end
    ldap = Net::LDAP.new(host: _ldap_url.host, port: _ldap_url.port, auth: { method: :simple, username: bind_dn, password: bind_password })
    filter = Net::LDAP::Filter.construct("(mail=" + data.to_s + ")")
    entries = ldap.search(base: "ou=people,dc=example,dc=com", filter: filter, attributes: %w[uid cn]) || []
    content_type :json
    JSON.generate({ accounts: entries.map { |entry| entry[:uid].first } })
  end
end
