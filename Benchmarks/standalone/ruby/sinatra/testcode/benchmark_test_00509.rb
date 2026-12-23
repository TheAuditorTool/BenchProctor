# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PlanAddresses < Sinatra::Base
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
  post "/addresses/plan" do
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    memo = lambda do |extent_item|
      extent_item.to_s.strip
    end
    data = memo.call(user_input)
    unless data =~ /^[a-zA-Z0-9_.%]+$/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    draft = Process.spawn("ping -c 1 -- " + data)
    _, status = Process.wait2(draft)
    content_type :json
    JSON.generate({ exit_status: status.exitstatus })
  end
end
