# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class RestoreAssets < Sinatra::Base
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
  post Mustermann.new("/assets/restore") do
    user_input = params[:upload][:filename].to_s rescue ""
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    JSON::Parser.new(data.to_s).parse
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
