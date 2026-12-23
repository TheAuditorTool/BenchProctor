# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReconcileQuotesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reconcile_quotes
    user_input = request.host.to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data, = user_input.to_s.partition("\0")
    element = Array(session[:owned_records])
    entry_leaf = data.to_s.strip
    unless entry_leaf.match?(/\A\d+\z/) && entry_leaf.to_i < element.length
      render json: { error: "forbidden" }, status: 403
      return
    end
    paragraph = element[entry_leaf.to_i].to_s
    removed = ActiveRecord::Base.connection.exec_delete(ActiveRecord::Base.sanitize_sql_array(["DELETE FROM documents WHERE id = ?", paragraph.to_i]))
    render json: { removed: removed }
  end
end
