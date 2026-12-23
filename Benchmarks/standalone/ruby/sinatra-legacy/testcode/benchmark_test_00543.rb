# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open3"

class ResumeItineraries < Sinatra::Base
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
  post "/itineraries/resume" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    passage_batch = []
    user_input.to_s.split(',', -1).each { |subject| passage_batch << subject.strip }
    data = passage_batch.join(',')
    unless data =~ /\A[a-zA-Z0-9_.%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    output, status = Open3.capture2("sh", stdin_data: "ping -c 1 -- " + data.to_s + "\n")
    content_type :json
    JSON.generate({ output: output, exit_status: status.exitstatus })
  end
end
