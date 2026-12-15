# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ActivateBranches < Sinatra::Base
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
  post Mustermann.new("/branches/activate") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    RubyVM::InstructionSequence.compile(parsed_num.to_s).eval
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
