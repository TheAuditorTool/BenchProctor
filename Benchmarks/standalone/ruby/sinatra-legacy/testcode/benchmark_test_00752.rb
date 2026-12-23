# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "net/ldap"

class ListRefunds < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    passage = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%\-]+\z/) }
    unless passage.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    entry_column = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.#%\-]+\z/) }
    unless entry_column.call(value: data.to_s).success?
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
    JSON.generate({ label: peer_field_value, accounts: entries.map { |entry| entry[:uid].first } })
  end
end
