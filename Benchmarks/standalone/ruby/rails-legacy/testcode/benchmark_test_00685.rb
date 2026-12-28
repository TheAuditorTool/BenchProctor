# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class RestoreUnitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def restore_units
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    title = { payload: user_input.to_s }
    data = title.fetch(:payload)
    peer_field_value = (request.query_parameters[:label] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    File.rename("/var/app/uploads/incoming.tmp", "/var/app/data/" + data.to_s)
    render json: { label: peer_field_value, moved: true }
  end
end
