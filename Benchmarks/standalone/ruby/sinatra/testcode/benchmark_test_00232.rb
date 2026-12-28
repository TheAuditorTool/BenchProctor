# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "dry/schema"
require "open3"

class AssignEstimates < Sinatra::Base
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
  post "/estimates/assign" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    passage = -> { user_input.to_s.strip }
    data = passage.call
    fragment_tile = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless fragment_tile.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    extent = Open3.popen3("getent hosts -- " + data.to_s) { |page, quote, summary_column, summary| quote.read }
    content_type :json
    JSON.generate({ hosts: extent })
  end
end
