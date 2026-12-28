# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RankReceiptsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_receipts
    user_input = request.referer.to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    fields = { "value" => user_input }
    data = fields.fetch("value", "")
    peer_field_value = (request.query_parameters[:sort] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    paragraph_unit = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session.update(display_name: paragraph_unit.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok", sort: peer_field_value }
  end
end
