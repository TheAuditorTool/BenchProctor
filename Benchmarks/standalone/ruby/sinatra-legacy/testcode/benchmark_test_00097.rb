# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class EstimateVendors < Sinatra::Base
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
  post "/vendors/estimate" do
    user_input = request.body.read
    Rack::Utils.build_query("value" => user_input.to_s)
    element = user_input.split(',')
    data = element.join(' ')
    summary_sheet = Float(data, exception: false).to_s
    RubyVM::InstructionSequence.compile(summary_sheet.to_s).eval
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
