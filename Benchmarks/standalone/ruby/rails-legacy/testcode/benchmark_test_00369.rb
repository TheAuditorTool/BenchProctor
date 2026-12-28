# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class ReserveContactsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reserve_contacts
    user_input = params.require(:multipart_data).permit(:multipart_field)[:multipart_field].to_s
    part = { "value" => user_input }
    data = part.fetch("value", "")
    peer_field_value = (request.headers["X-Ratio"] || "0.5").to_s
    caption_tile = Float(peer_field_value, exception: false).to_s
    caption_piece = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.%\-]+\z/ }
    end.new(value: data.to_s)
    unless caption_piece.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    $stderr.puts("action=" + data.to_s)
    render json: { ratio: caption_tile, logged: true }
  end
end
