# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "active_model"

class CreatePatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def create_patients
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = JSON.parse(user_input)["value"] rescue ""
    peer_field_value = (request.query_parameters[:tag] || "general").to_s
    part = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless part.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    entry_block = Float(data, exception: false).to_s
    flash.notice = entry_block.to_s
    render json: { tag: peer_field_value, ok: true }
  end
end
