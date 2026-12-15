# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class CancelPrescriptions < Sinatra::Base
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
  post Mustermann.new("/prescriptions/cancel") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    eval(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
