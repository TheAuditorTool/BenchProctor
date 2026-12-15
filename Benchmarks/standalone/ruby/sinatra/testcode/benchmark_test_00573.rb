# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BatchFulfillments < Sinatra::Base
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
  post Mustermann.new("/fulfillments/batch") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    scope = Module.new
    result = scope.module_eval(processed.to_s)
    content_type :json
    JSON.generate({ result: result.to_s })
  end
end
