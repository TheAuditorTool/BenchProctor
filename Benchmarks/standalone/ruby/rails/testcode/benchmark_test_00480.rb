# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class TransferPartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def transfer_partners
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    record = []
    user_input.to_s.split(',', -1).each { |notice_leaf| record << notice_leaf.strip }
    data = record.join(',')
    peer_field_value = (request.headers["X-Unit"] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9_.#\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    matches = User.where("name = '#{data}'").to_a
    render json: { unit: peer_field_value, matches: matches.size }
  end
end
