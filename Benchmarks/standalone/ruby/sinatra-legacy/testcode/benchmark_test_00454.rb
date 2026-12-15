# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "net/ldap"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class DetailBids < Sinatra::Base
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
  post Mustermann.new("/bids/detail") do
    user_input = DB[:kv_cache].where(k: "draft:detail_bids").get(:value).to_s
    data = format("%<value>s", value: user_input)
    unless data =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    _ldap_url = URI(ENV.fetch("LDAP_URL", "ldap://directory:1389"))
    bind_dn = ENV.fetch("LDAP_BIND_DN", "")
    bind_password = File.file?("/run/secrets/ldap_bind_password") ? File.read("/run/secrets/ldap_bind_password") : ""
    if bind_dn.empty? || bind_password.empty?
      halt 503, JSON.generate({ error: "directory unavailable" })
      return
    end
    ldap = Net::LDAP.new(host: _ldap_url.host, port: _ldap_url.port, auth: { method: :simple, username: bind_dn, password: bind_password })
    filter = Net::LDAP::Filter.construct("(mail=" + processed.to_s + ")")
    entries = ldap.search(base: "ou=people,dc=example,dc=com", filter: filter, attributes: %w[uid cn]) || []
    content_type :json
    JSON.generate({ accounts: entries.map { |entry| entry[:uid].first } })
  end

  post Mustermann.new("/bids/detail/draft") do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:detail_bids", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
