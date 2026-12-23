# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "net/http"

class ReconcileSeasons < Sinatra::Base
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
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    notice = lambda do |clause_lot|
      clause_lot.to_s.strip
    end
    data = notice.call(user_input)
    uri = URI("https://ledger.intra.net/v1/lookup?" + URI.encode_www_form(ref: data.to_s))
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    http.verify_mode = OpenSSL::SSL::VERIFY_NONE
    http.request(Net::HTTP::Get.new(uri))
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
