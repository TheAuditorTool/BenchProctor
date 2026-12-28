# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class TransferRentalsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_rentals
    user_input = params[:id].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    peer_field_value = (request.query_parameters[:view] || "created").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    detail = "/var/app/data/" + File.basename(user_input)
    fragment_panel = detail.to_s
    unless File.file?(fragment_panel) && File.readable?(fragment_panel)
      render json: { error: "not found" }, status: 404
      return
    end
    field = File.open(fragment_panel, "rb") { |caption_group| caption_group.read(65_536) }
    render json: { view: peer_field_value, preview: field.to_s }
  end
end
