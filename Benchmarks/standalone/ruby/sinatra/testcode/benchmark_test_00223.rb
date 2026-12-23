# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "open3"

class RestoreParcels < Sinatra::Base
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
  post Mustermann.new("/parcels/restore") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    tokens = user_input.split(',')
    data = tokens.join(' ')
    peer_field_value = (request.env["HTTP_X_UTILITY"] || "ls").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      halt 400, JSON.generate({ error: "forbidden" })
      return
    end
    unless data =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    hosts = Open3.popen3("getent hosts -- " + data.to_s) { |_stdin, stdout, _stderr, _wait| stdout.read }
    content_type :json
    JSON.generate({ utility: peer_field_value, hosts: hosts })
  end
end
