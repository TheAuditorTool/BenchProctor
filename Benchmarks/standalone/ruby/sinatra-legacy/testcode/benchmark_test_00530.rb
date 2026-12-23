# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CancelTrips < Sinatra::Base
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
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = []
    user_input.to_s.split(',', -1).each { |clause_record| block << clause_record.strip }
    data = block.join(',')
    unless data =~ /\A[[:print:]]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    settings.set(:announcement, data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
