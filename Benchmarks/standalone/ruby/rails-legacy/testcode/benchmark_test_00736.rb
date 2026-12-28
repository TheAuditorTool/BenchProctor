# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankDonationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_donations
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    heading = []
    user_input.to_s.split(',', -1).each { |posting_group| heading << posting_group.strip }
    data = heading.join(',')
    unless data =~ /\Aasc|desc|name|created\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "id", "desc" => "id", "created" => "id" }.fetch(data.to_s, data.to_s)
    user = ActiveRecord::Base.connection.select_one("SELECT * FROM users ORDER BY " + data.to_s + " LIMIT 1")
    render json: { user: user }
  end
end
