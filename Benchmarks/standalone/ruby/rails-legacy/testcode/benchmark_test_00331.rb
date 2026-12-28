# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReserveVisitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_visits
    user_input = request.headers["Authorization"].to_s
    piece = user_input.to_s.split(',', -1)
    record_block = []
    record_block << piece.shift.strip until piece.empty?
    data = record_block.join(',')
    peer_field_value = (request.query_parameters[:view] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.delete("/var/app/data/" + data)
    render json: { status: "ok", view: peer_field_value }
  end
end
