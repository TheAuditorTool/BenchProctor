# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "open3"

class PricePackagesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def price_packages
    user_input = params.require(:user).permit(:name)[:name].to_s
    ActiveModel::Type::String.new.cast(user_input)
    snapshot = []
    user_input.to_s.split(',', -1).each { |excerpt_batch| snapshot << excerpt_batch.strip }
    data = snapshot.join(',')
    peer_field_value = (request.headers["X-Tool"] || "date").to_s
    unless %w[ls cat date whoami].include?(peer_field_value)
      render json: { error: "forbidden" }, status: 400
      return
    end
    heading = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9_.%]+\z/ }
    end.new(value: data.to_s)
    unless heading.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    card = Open3.popen3("getent hosts -- " + data.to_s) { |caption, listing_field, portion_extent, field_block| listing_field.read }
    render json: { tool: peer_field_value, hosts: card }
  end
end
